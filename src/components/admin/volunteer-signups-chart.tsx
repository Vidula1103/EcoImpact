/**
 * @file Firebase Security Rules for EcoImpact Platform
 * @description This ruleset enforces a user-ownership model for private data,
 * allows public read access to certain collections, and restricts write access
 * based on user authentication and authorization.
 *
 * Data Structure:
 * - /users/{userId}: Stores user profile information, accessible only to the user.
 * - /activities/{activityId}: Stores activity information, publicly readable, but
 *   write access is restricted to authorized users. Includes `eventLeaderId` for
 *   authorization checks.
 * - /volunteers/{volunteerId}: Stores volunteer information, publicly readable,
 *   write access restricted to authenticated users.
 * - /users/{userId}/footprints/{footprintId}: Stores user's footprint data, only
 *   accessible to the respective user.
 * - /users/{userId}/certificates/{certificateId}: Stores user's certificates, only
 *   accessible to the respective user.
 * - /activityParticipations/{activityParticipationId}: Stores activity participation
 *   records.
 * - /attendance/{attendanceId}: Stores attendance records for activities, write access
 *   limited to authenticated users.
 * - /roles_admin/{userId}: Used to grant admin privileges. If a document exists
 *   for a user in this collection, they are considered an admin.
 *
 * Key Security Decisions:
 * - Users can only access their own data under their respective /users/{userId} path.
 * - Listing of users is disallowed for privacy reasons.
 * - Activities are publicly readable, but creating, updating, and deleting them
 *   requires authentication and potentially authorization (e.g., event leader).
 * - The rules leverage denormalization, such as including the `eventLeaderId` in the
 *   Activity document, to avoid costly `get()` calls in the security rules.
 * - Global admin roles are managed through existence checks on the `/roles_admin/{uid}` collection.
 */
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    /**
     * @description Checks if the user is signed in.
     */
    function isSignedIn() {
      return request.auth != null;
    }

    /**
     * @description Checks if the request is made by the owner of the resource.
     */
    function isOwner(userId) {
      return request.auth.uid == userId;
    }

    /**
     * @description Checks if the request is made by an existing owner of the resource.
     */
    function isExistingOwner(userId) {
      return isOwner(userId) && resource != null;
    }

    /**
     * @description Checks if the requesting user is an admin based on the existence
     * of a document in the /roles_admin/{userId} collection.
     */
    function isAdmin() {
      return exists(/databases/$(database)/documents/roles_admin/$(request.auth.uid));
    }

    /**
     * @description Rules for the /users/{userId} collection.
     * @path /users/{userId}
     * @allow (create) User iKxdkxUdO7RJuzftsBNHbxkmCFJ2 creates their own profile document with matching ID.
     * @allow (get) User iKxdkxUdO7RJuzftsBNHbxkmCFJ2 reads their own profile document.
     * @allow (update) User iKxdkxUdO7RJuzftsBNHbxkmCFJ2 updates their own profile document.
     * @allow (delete) User iKxdkxUdO7RJuzftsBNHbxkmCFJ2 deletes their own profile document.
     * @deny (create) User abc tries to create user iKxdkxUdO7RJuzftsBNHbxkmCFJ2's profile.
     * @deny (get) User abc tries to read user iKxdkxUdO7RJuzftsBNHbxkmCFJ2's profile document.
     * @principle Enforces document ownership for all operations.
     */
    match /users/{userId} {
      allow get: if isOwner(userId);
      allow list: if false;
      allow create: if isOwner(userId) && request.resource.data.id == userId;
      allow update: if isExistingOwner(userId) && request.resource.data.id == resource.data.id;
      allow delete: if isExistingOwner(userId);
    }

    /**
     * @description Rules for the /activities/{activityId} collection.
     * @path /activities/{activityId}
     * @allow (get, list) Any user can read activity data.
     * @allow (create) Only an admin can create an activity.
     * @allow (update) Only the event leader or an admin can update the activity.
     * @allow (delete) Only an admin can delete the activity.
     * @deny (create) Non-admin user attempts to create a new activity.
     * @deny (update) User who is neither the event leader nor an admin attempts to update an activity.
     * @principle Allows public read access but restricts write access to admins and event leaders.
     */
    match /activities/{activityId} {
      allow get, list: if true;
      allow create: if isAdmin();
      allow update: if isAdmin() || (isSignedIn() && resource.data.eventLeaderId == request.auth.uid && resource != null);
      allow delete: if isAdmin() && resource != null;
    }

    /**
     * @description Rules for the /volunteers/{volunteerId} collection.
     * @path /volunteers/{volunteerId}
     * @allow (get, list) Any user can read volunteer data.
     * @allow (create, update, delete) Only an admin can modify volunteer data.
     * @deny (create, update, delete) Non-admin user attempts to create, update, or delete volunteer data.
     * @principle Allows public read access but restricts write access to admins only.
     */
    match /volunteers/{volunteerId} {
      allow get, list: if true;
      allow create: if isAdmin();
      allow update: if isAdmin() && resource != null;
      allow delete: if isAdmin() && resource != null;
    }

    /**
     * @description Rules for the /users/{userId}/footprints/{footprintId} collection.
     * @path /users/{userId}/footprints/{footprintId}
     * @allow (create) User iKxdkxUdO7RJuzftsBNHbxkmCFJ2 creates a footprint document under their user ID.
     * @allow (get) User iKxdkxUdO7RJuzftsBNHbxkmCFJ2 reads their own footprint document.
     * @allow (update) User iKxdkxUdO7RJuzftsBNHbxkmCFJ2 updates their own footprint document.
     * @allow (delete) User iKxdkxUdO7RJuzftsBNHbxkmCFJ2 deletes their own footprint document.
     * @deny (create) User abc tries to create a footprint document under user iKxdkxUdO7RJuzftsBNHbxkmCFJ2's ID.
     * @deny (get) User abc tries to read user iKxdkxUdO7RJuzftsBNHbxkmCFJ2's footprint document.
     * @principle Enforces document ownership, restricting access to the owner only.
     */
    match /users/{userId}/footprints/{footprintId} {
      allow get: if isOwner(userId);
      allow list: if isOwner(userId);
      allow create: if isOwner(userId) && request.resource.data.userId == userId;
      allow update: if isExistingOwner(userId) && request.resource.data.userId == resource.data.userId;
      allow delete: if isExistingOwner(userId);
    }

    /**
     * @description Rules for the /users/{userId}/certificates/{certificateId} collection.
     * @path /users/{userId}/certificates/{certificateId}
     * @allow (create) User iKxdkxUdO7RJuzftsBNHbxkmCFJ2 creates a certificate document under their user ID.
     * @allow (get) User iKxdkxUdO7RJuzftsBNHbxkmCFJ2 reads their own certificate document.
     * @allow (update) User iKxdkxUdO7RJuzftsBNHbxkmCFJ2 updates their own certificate document.
     * @allow (delete) User iKxdkxUdO7RJuzftsBNHbxkmCFJ2 deletes their own certificate document.
     * @deny (create) User abc tries to create a certificate document under user iKxdkxUdO7RJuzftsBNHbxkmCFJ2's ID.
     * @deny (get) User abc tries to read user iKxdkxUdO7RJuzftsBNHbxkmCFJ2's certificate document.
     * @principle Enforces document ownership, restricting access to the owner only.
     */
    match /users/{userId}/certificates/{certificateId} {
      allow get: if isOwner(userId);
      allow list: if isOwner(userId);
      allow create: if isOwner(userId) && request.resource.data.userId == userId;
      allow update: if isExistingOwner(userId) && request.resource.data.userId == resource.data.userId;
      allow delete: if isExistingOwner(userId);
    }

    /**
     * @description Rules for the /activityParticipations/{activityParticipationId} collection.
     * @path /activityParticipations/{activityParticipationId}
     * @allow (get, list) Authenticated users can read activity participation data.
     * @allow (create) Authenticated users can create activity participation data. The userId in the request must match the authenticated user's ID.
     * @allow (update) Only admins can update activity participation data.
     * @allow (delete) Only admins can delete activity participation data.
     * @deny (create) User attempts to create activity participation data with a userId that doesn't match their auth ID.
     * @principle Enforces that a user can only create activity participation records for themselves.  Admins can update/delete.
     */
    match /activityParticipations/{activityParticipationId} {
      allow get, list: if isSignedIn();
      allow create: if isSignedIn() && request.resource.data.userId == request.auth.uid;
      allow update: if isAdmin() && resource != null;
      allow delete: if isAdmin() && resource != null;
    }

    /**
     * @description Rules for the /attendance/{attendanceId} collection.
     * @path /attendance/{attendanceId}
     * @allow (get, list) Only admins can list attendance records.
     * @allow (create) Authenticated users can create attendance records.
     * @allow (update, delete) Only admins can update or delete attendance records.
     * @deny (create, update, delete) Non-admin attempts to modify attendance data.
     */
    match /attendance/{attendanceId} {
      allow get, list: if isAdmin();
      allow create: if isSignedIn();
      allow update: if isAdmin() && resource != null;
      allow delete: if isAdmin() && resource != null;
    }

    /**
     * @description Rules for the /roles_admin/{userId} collection.
     * @path /roles_admin/{userId}
     * @allow (get) Any authenticated user can check for admin status.
     * @allow (list) No listing allowed.
     * @allow (create) Only an existing admin can grant another user admin privileges.
     * @allow (update) Not allowed
     * @allow (delete) Only an existing admin can revoke another user's admin privileges.
     * @deny (create) Non-admin user attempts to grant admin privileges to another user.
     * @deny (delete) Non-admin user attempts to revoke admin privileges from another user.
     * @principle Enforces that only admins can manage admin roles.
     */
    match /roles_admin/{userId} {
      allow get: if isSignedIn();
      allow list: if false;
      allow create: if isAdmin();
      allow update: if false;
      allow delete: if isAdmin() && resource != null;
    }
  }
}
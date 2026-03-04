import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  type Submission = {
    name : Text;
    email : Text;
    serviceType : Text;
    message : Text;
  };

  let submissions = List.empty<Submission>();

  public shared ({ caller }) func submit(name : Text, email : Text, serviceType : Text, message : Text) : async () {
    if (name.size() == 0 or email.size() == 0 or serviceType.size() == 0 or message.size() == 0) {
      Runtime.trap("All fields must be filled. ")();
    };
    let submission : Submission = {
      name;
      email;
      serviceType;
      message;
    };
    submissions.add(submission);
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    submissions.toArray();
  };
};

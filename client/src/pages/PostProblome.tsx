import { PostProblemForm } from "../components/forms/PostProblomeForm";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";

const PostProblome = () => {
  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center text-primary">
            Post Your Problem
          </CardTitle>
        </CardHeader>
        <CardContent>
          <PostProblemForm />
        </CardContent>
      </Card>
    </div>
  );
};

export default PostProblome;

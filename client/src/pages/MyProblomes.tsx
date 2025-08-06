import { useEffect } from "react";
import { MapPin, MessageSquare, ThumbsUp, Clock, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { fetchProblems } from "../features/problome/problome.slice";
import { Loader } from "../components/general/Loader";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { formatDistanceToNow } from "date-fns";

const MyProblomes = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { problems, loading, error } = useAppSelector(
    (state) => state.problome
  );
  const { currentUser } = useAppSelector((state) => state.user);

  useEffect(() => {
    if (currentUser?._id) {
      dispatch(fetchProblems());
    }
  }, [dispatch, currentUser?._id]);

  const handleProblemClick = (id: string) => {
    navigate(`/problems/${id}`);
  };

  if (loading) return <Loader />;
  if (error) return <div className="text-red-500 p-4">Error: {error}</div>;
  if (!problems.length)
    return <div className="p-4 text-center">No problems found</div>;

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">My Reported Problems</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {problems.map((problem) => {
          return (
            <Card
              key={problem._id}
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => handleProblemClick(problem._id)}
            >
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg line-clamp-2">
                    {problem.title}
                  </CardTitle>
                  <Badge
                    variant={
                      problem.status === "open" ? "default" : "secondary"
                    }
                    className="ml-2"
                  >
                    {problem.status}
                  </Badge>
                </div>
                <CardDescription className="flex items-center text-sm mt-1">
                  <User className="h-4 w-4 mr-1" />
                  {problem.user?.name || "Anonymous"}
                </CardDescription>
              </CardHeader>

              <CardContent className="pb-2">
                <p className="text-sm line-clamp-3">{problem.description}</p>

                {problem.location?.address && (
                  <div className="flex items-center mt-3 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="line-clamp-1">
                      {problem.location.address}
                    </span>
                  </div>
                )}

                {problem.image && (
                  <div className="mt-3 rounded-md overflow-hidden">
                    <img
                      src={problem.image}
                      alt={problem.title}
                      className="w-full h-40 object-cover"
                    />
                  </div>
                )}
              </CardContent>

              <CardFooter className="flex justify-between items-center pt-2">
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center">
                    <ThumbsUp className="h-4 w-4 mr-1" />
                    <span>{problem.upvotes || 0}</span>
                  </div>
                  <div className="flex items-center">
                    <MessageSquare className="h-4 w-4 mr-1" />
                    <span>{problem.solutions?.length || 0}</span>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  {formatDistanceToNow(new Date(problem.createdAt), {
                    addSuffix: true,
                  })}
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default MyProblomes;

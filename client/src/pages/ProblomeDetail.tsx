import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { useEffect } from "react";
import { fetchProblemById } from "../features/problome/problome.slice";
import { toast } from "sonner";
import { Loader } from "../components/general/Loader";
import {
  Clock,
  Edit,
  MapPin,
  MessageSquare,
  ThumbsUp,
  Trash2,
  User,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Badge } from "../components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";

const ProblomeDetail = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { currentProblem, loading, error } = useAppSelector(
    (state) => state.problome
  );
  const { currentUser } = useAppSelector((state) => state.user);
  // console.log("current user : ", currentUser);

  useEffect(() => {
    if (id) {
      dispatch(fetchProblemById(id));
    }
  }, [dispatch, id]);

  const handleUpvote = () => {
    // Implement upvote logic
    toast("Your upvote has been recorded");
  };

  const handleEdit = () => {
    // Navigate to edit page
  };

  const handleDelete = () => {
    // Implement delete logic
    toast("Problem has been deleted");
  };

  if (loading) return <Loader />;
  if (error) return <div className="text-red-500 p-4">Error: {error}</div>;
  if (!currentProblem) return <div className="p-4">Problem not found</div>;

  return (
    <div className="">
      {/* Problem Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold">{currentProblem.title}</h1>
          <div className="flex items-center mt-2 space-x-4">
            <div className="flex items-center text-sm text-muted-foreground">
              <User className="h-4 w-4 mr-1" />
              <span>
                {currentProblem.user?.username ||
                  currentUser?.username ||
                  "Anonymous"}
              </span>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Clock className="h-4 w-4 mr-1" />
              <span>
                {formatDistanceToNow(new Date(currentProblem.createdAt), {
                  addSuffix: true,
                })}
              </span>
            </div>
          </div>
        </div>
        <Badge
          variant={currentProblem.status === "open" ? "default" : "secondary"}
          className="ml-2"
        >
          {currentProblem.status}
        </Badge>
      </div>

      {/* Problem Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Problem Image */}
          {currentProblem.image && (
            <div className="rounded-lg overflow-hidden border">
              <img
                src={currentProblem.image}
                alt={currentProblem.title}
                className="w-full h-auto max-h-96 object-cover"
              />
            </div>
          )}

          {/* Problem Description */}
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line">
                {currentProblem.description}
              </p>
            </CardContent>
          </Card>

          {/* Location */}
          {currentProblem.location?.address && (
            <Card>
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2 text-muted-foreground" />
                  <span>{currentProblem.location.address}</span>
                </div>
                {/* You could add a small map here using Google Maps or Mapbox */}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          {currentUser?._id === currentProblem.userId && (
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="flex space-x-2">
                <Button
                  variant="outline"
                  onClick={handleEdit}
                  className="flex-1"
                >
                  <Edit className="h-4 w-4 mr-2" /> Edit
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  className="flex-1"
                >
                  <Trash2 className="h-4 w-4 mr-2" /> Delete
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Upvotes</span>
                <div className="flex items-center">
                  <ThumbsUp className="h-4 w-4 mr-1" />
                  <span>{currentProblem.upvotes || 0}</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Solutions</span>
                <div className="flex items-center">
                  <MessageSquare className="h-4 w-4 mr-1" />
                  <span>{currentProblem.solutions?.length || 0}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleUpvote} className="w-full">
                <ThumbsUp className="h-4 w-4 mr-2" /> Upvote
              </Button>
            </CardFooter>
          </Card>

          {/* Author */}
          <Card>
            <CardHeader>
              <CardTitle>Posted By</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarImage src={currentProblem.user?.avatar} />
                  <AvatarFallback>
                    {currentProblem.user?.name?.charAt(0) || "A"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">
                    {currentProblem.user?.name || "Anonymous"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Member since{" "}
                    {currentProblem.user?.createdAt
                      ? formatDistanceToNow(
                          new Date(currentProblem.user.createdAt),
                          { addSuffix: false }
                        )
                      : "a while"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Solutions Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Solutions</h2>

        {/* Add Solution Form - Only if problem is open */}
        {/* {currentProblem.status === "open" && <AddSolutionForm problemId={currentProblem.id} />}
        
        {/* Solutions List */}
        {/* <SolutionList solutions={currentProblem.solutions || []} /> */}
      </div>
    </div>
  );
};

export default ProblomeDetail;

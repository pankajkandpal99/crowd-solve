import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { MapPin } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader } from "../general/Loader";
import {
  problemFormSchema,
  ProblemFormValues,
} from "../../schema/problome.schema";
import {
  clearProblemError,
  createProblem,
  resetProblemCreation,
} from "../../features/problome/problome.slice";
import ImageUploadManager from "../general/ImageUploadManager";

export const PostProblemForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, created } = useAppSelector((state) => state.problome);

  const form = useForm<ProblemFormValues>({
    resolver: zodResolver(problemFormSchema),
    defaultValues: {
      title: "",
      description: "",
      location: {
        address: "",
        coordinates: undefined,
      },
      image: undefined,
    },
  });

  const currentImage = form.watch("image");
  const displayImages = currentImage ? [currentImage] : [];

  const handleImageChange = (files: (string | File)[]) => {
    if (files.length === 0) {
      form.setValue("image", undefined);
      return;
    }

    // Since we only allow one image, take the first one
    const file = files[0];
    if (file instanceof File) {
      form.setValue("image", file);
      form.clearErrors("image");
    }
  };

  const onSubmit = async (data: ProblemFormValues) => {
    try {
      await dispatch(createProblem(data));
    } catch (err) {
      console.error("Error_Post_Problome : ", err);
      toast.error("Failed to post problem");
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          form.setValue("location.coordinates", [longitude, latitude]);
          form.setValue(
            "location.address",
            `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`
          );
        },
        (error) => {
          console.log("Error_Get_Location : ", error);
          toast.error("Could not get your location. Please enter manually.");
        }
      );
    } else {
      toast.error("Geolocation is not supported by this browser.");
    }
  };

  useEffect(() => {
    if (created) {
      toast.success("Problem posted successfully!");
      dispatch(resetProblemCreation());
      navigate("/");
    }
  }, [created, dispatch, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearProblemError());
    }
  }, [error, dispatch]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Title Field */}
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Problem Title</FormLabel>
              <FormControl>
                <Input
                  placeholder="Brief description of your problem..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Description Field */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Detailed Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Explain your problem in detail..."
                  rows={6}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Location Fields */}
        <div className="space-y-2">
          <FormLabel>Location</FormLabel>
          <div className="flex gap-2">
            <FormField
              control={form.control}
              name="location.address"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input placeholder="Enter location (optional)" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="button"
              variant="outline"
              onClick={getCurrentLocation}
              className="flex items-center gap-2"
            >
              <MapPin className="h-4 w-4" />
              Use Current
            </Button>
          </div>
        </div>

        {/* Image Upload Field */}
        <FormField
          control={form.control}
          name="image"
          render={() => (
            <FormItem>
              <FormLabel>Add Image (Optional)</FormLabel>
              <FormControl>
                <ImageUploadManager
                  images={displayImages}
                  onChange={handleImageChange}
                  maxImages={1}
                  ButtonText="Upload Image"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? <Loader size="small" /> : "Post Problem"}
        </Button>
      </form>
    </Form>
  );
};

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Avatar,
  Button,
} from "@nextui-org/react";

// Datos de la tarjeta. Se pueden sobreescribir por props/context más adelante.
const discordBio = "Persona promedio con una vida re loca. (ndeah xd)";
const defaultAvatar =
  "https://ui-avatars.com/api/?name=Confused&background=1e1e2f&color=ccd6f6";

export default function ProfileCard() {
  const [isFollowed, setIsFollowed] = useState(false);

  return (
    <Card className="max-w-[340px]">
      <CardHeader className="justify-between">
        <div className="flex gap-5">
          <Avatar
            isBordered
            radius="full"
            size="md"
            src={defaultAvatar}
            alt="Avatar de Confused"
          />
          <div className="flex flex-col gap-1 items-start justify-center">
            <h4 className="text-small font-semibold leading-none text-default-600">
              Confused
            </h4>
            <h5 className="text-small tracking-tight text-default-400">@Soy-C</h5>
          </div>
        </div>
        <Button
          className={
            isFollowed ? "bg-transparent text-foreground border-default-200" : ""
          }
          color="primary"
          radius="full"
          size="sm"
          onPress={() => setIsFollowed((f) => !f)}
        >
          {isFollowed ? "Siguiendo" : "Seguir"}
        </Button>
      </CardHeader>
      <CardBody className="px-3 py-0 text-small text-default-400">
        <p>{discordBio}</p>
      </CardBody>
      <CardFooter className="gap-3">
        <div className="flex gap-1 items-center">
          <b className="font-medium text-default-400">
            {isFollowed ? 1 : 0}
          </b>
          <p className="text-default-400">seguidores</p>
        </div>
      </CardFooter>
    </Card>
  );
}

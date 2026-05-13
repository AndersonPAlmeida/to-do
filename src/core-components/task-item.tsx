import { useState } from "react";
import ButtonIcon from "../components/button-icon";
import Card from "../components/card";
import InputCheckBox from "../components/input-checkbox";
import Text from "../components/text";
import TrashIcon from "../assets/icons/trash.svg?react"
import PencilIcon from "../assets/icons/pencil.svg?react"
import CheckIcon from "../assets/icons/check.svg?react"
import XIcon from "../assets/icons/x.svg?react"
import InputText from "../components/input-text";

export default function TaskItem() {
  const [isEditing, setEditing] = useState(false)

  function handleEditTask() {
    setEditing(true)
  }

  function handleExitEditTask() {
    setEditing(false)
  }

  return (
    <Card size="md" className="flex items-center gap-4">
      {!isEditing ? (
        <>
          <InputCheckBox />
          <Text className=" flex-1">💸 Fazer Compras da se,ama</Text>
          <div className="flex gap-1">
            <ButtonIcon icon={TrashIcon} variant="tertiary" />
            <ButtonIcon icon={PencilIcon} variant="tertiary"  onClick={handleEditTask}/>
          </div>
        </>
      ) : (
        <>
          <InputText className="flex-1"/>
          <div className="flex gap-1">
            <ButtonIcon icon={XIcon} variant="secondary" onClick={handleExitEditTask}/>
            <ButtonIcon icon={CheckIcon} variant="primary" />
          </div>
        </>
      )}
    </Card>
  )
}
interface User {
    userId: number,
    stepCount?: number,
    stepGoal?: number,
    measurement: "KG" |"LBS",
    routines?: TrainDay[]
    completedTrainings?: TrainDay[]
}

interface TrainDay{
  id: number,
  name: string,
  excercises: Excercise[]
  length: number
}

interface Excercise{
  id: number,
  name: string,
  image?: string,
  sets: Set[]
}

interface Set{
  reps: number,
  weight: number
}
    
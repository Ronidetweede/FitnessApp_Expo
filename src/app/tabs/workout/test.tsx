const ExcerciseBoxComponent = ({excercise} : {excercise: ActiveRoutineExercise}) => {

  const {addSetToExercise} = useContext(RoutineContext);
  const baseUrl = "https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/";

  return(
    <View style={styles.cardLined}>
      <View style={styles.exerciseRow}>
        <Image source={{uri: baseUrl + excercise.image}} style={{width:30, height:30}}/>
        <Text style={styles.bigText}>{excercise.name}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={styles.valueRowExerciseText}>SET</Text>
        <Text style={styles.valueRowExerciseText}>KG</Text>
        <Text style={styles.valueRowExerciseText}>REPS</Text>
      </View>
      <FlatList
        data={excercise.sets}
        renderItem={({item, index}) => <ExcerciseAmountComponent index={index} set={item} excerciseId={excercise.exercise_id}/>}
      />
      <Pressable onPress={() => addSetToExercise(excercise.exercise_id)}>
        <Text>+ Add Set</Text>
      </Pressable>
    </View>
  )
}

const ExcerciseAmountComponent = ({set, index, excerciseId} : {excerciseId: string, set: ActiveRoutineSet, index: number}) => {

  const {updateWeight, updateReps} = useContext(RoutineContext);

  return(
    <View style={styles.valueRowExcercises}>
      <Text style={styles.valueRowExerciseText}>{set.set_number}</Text>
      <TextInput
        style={styles.valueRowExerciseText}
        placeholder="-"
        placeholderTextColor="#a6a6a6"
        keyboardType="decimal-pad"
        value={set.weight === null ? "" : String(set.weight)}
        onChangeText={(text) => updateWeight(index, excerciseId, text === "" ? null : Number(text))}
      />
      <TextInput
        style={styles.valueRowExerciseText}
        placeholder="-"
        placeholderTextColor="#a6a6a6"
        keyboardType="number-pad"
        value={set.reps === null ? "" : String(set.reps)}
        onChangeText={(text) => updateReps(index, excerciseId, text === "" ? null : Number(text))}
      />
    </View>
  )
}
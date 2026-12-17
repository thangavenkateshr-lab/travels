import Place from '../../../models/placeModel'
export default async function Get(){
    const places = await Place.find();
}
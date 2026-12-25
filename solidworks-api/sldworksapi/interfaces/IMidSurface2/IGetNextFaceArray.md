---
type: method
interface: IMidSurface2
member: IGetNextFaceArray
returns: Face2
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [geometry]
---

# IMidSurface2.IGetNextFaceArray

Obsolete. Superseded by IMidSurface3::IGetNextFaceArray.

## Signature

```csharp
Face2 IGetNextFaceArray(out Face2 FromFrontFaceListDisp, out System.Int32 SizeOfFrontFaceList, out Face2 FromFaceBackListDisp, out System.Int32 SizeOfBackFaceList, out System.Double Thickness)
```

## Parameters

- `FromFrontFaceListDisp` (Face2): List of front faces
- `SizeOfFrontFaceList` (System.Int32): Number of front faces
- `FromFaceBackListDisp` (Face2): List of back faces
- `SizeOfBackFaceList` (System.Int32): Number of back faces
- `Thickness` (System.Double): Thickness between the faces

## Return Value

Next face

## Remarks

A separator is needed between the front faces and back faces. Thus, a NULL always exists between the front faces and the back faces.

For example, if there are five faces in the model, then the mid-surface has five faces. To get the five faces:
- Call IMidSurface2::IGetGetFirstFaceArray once.
- Call IMidSurface2::IGetNextFaceArray four times.

At each call, the data is arranged as follows if there is one front face in the array:

[Neutral face], [front face], NULL, [back face]

If there are more than one front face in the array, then the data is arranged as follows:

[Neutral face], [front face1, front face2], NULL, [back face1, back face2]

Call IMidSurface2::IGetFirstFaceArray to get the first face from the original paired faces.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IMidSurface2.GetFirstFaceArray`
- `IMidSurface2.GetNextFaceArray`
- `IMidSurface2.GetFaceCount`

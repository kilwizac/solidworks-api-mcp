---
type: method
interface: IMidSurface3
member: IGetFirstFaceArray
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IMidSurface3.IGetFirstFaceArray

Gets the first face and the thickness between the faces.

## Signature

```csharp
Face2 IGetFirstFaceArray(out Face2 FromFrontFaceListDisp, out System.Int32 SizeOfFrontFaceList, out Face2 FromFaceBackListDisp, out System.Int32 SizeOfBackFaceList, out System.Double Thickness)
```

## Parameters

- `FromFrontFaceListDisp` (Face2):

  - in-process, unmanaged C++: Pointer to an array of front faces

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `SizeOfFrontFaceList` (System.Int32): Number of front faces
- `FromFaceBackListDisp` (Face2):

  - in-process, unmanaged C++: Pointer to an array of back faces

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `SizeOfBackFaceList` (System.Int32): Number of back faces
- `Thickness` (System.Double): Thickness between the faces

## Return Value

First face

## Remarks

A separator is needed between the front faces and back faces. Thus, a NULL always exists between the front faces and the back faces.

For example, if there are five faces in the model, then the mid-surface has five faces. To get the five faces:
- Call IMidSurface3::IGetGetFirstFaceArray once.
- Call IMidSurface3::IGetNextFaceArray four times.

At each call, the data is arranged as follows if there is one front face in the array:

[Neutral face], [front face], NULL, [back face]

If there are more than one front face in the array, then the data is arranged as follows:

[Neutral face], [front face1, front face2], NULL, [back face1, back face2]

To get the next face from the original paired faces, call IMidSurface3::IGetNextFaceArray.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IMidSurface3.GetFaceCount`
- `IMidSurface3.GetFirstFaceArray`
- `IMidSurface3.GetNextFaceArray`
- `IMidSurface3.IGetNextFaceArray`

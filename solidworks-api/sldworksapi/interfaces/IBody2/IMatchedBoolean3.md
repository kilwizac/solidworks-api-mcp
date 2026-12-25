---
type: method
interface: IBody2
member: IMatchedBoolean3
returns: EnumBodies2
docset: sldworksapi
deprecated: true
since_version: 2003 SP0
categories: [documents, geometry]
---

# IBody2.IMatchedBoolean3

Obsolete. Superseded by IBody2::IMatchedBoolean4.

## Signature

```csharp
EnumBodies2 IMatchedBoolean3(System.Int32 OperationType, System.Int32 ToolBodyCount, ref Body2 ToolBodyArr, System.Int32 NumOfMatchingFaces, ref Face2 FaceList1, ref Face2 FaceList2, out System.Int32 ErrorCode)
```

## Parameters

- `OperationType` (System.Int32):

  One of these operation types:
  - SWBODYADD
  - SWBODYCUT
  - SWCODYINTERSECT
- `ToolBodyCount` (System.Int32): Number of bodies
- `ToolBodyArr` (Body2): Array of bodies of size ToolBodyCount
- `NumOfMatchingFaces` (System.Int32): Number of matching faces
- `FaceList1` (Face2): First face list (see Remarks)
- `FaceList2` (Face2): Second face list (see Remarks)
- `ErrorCode` (System.Int32): Error indicated as defined inswBodyOperationError_e

## Return Value

Pointer to the IEnumBodies2 object for a list of matches

## Remarks

The concept of match means that the caller tells the boolean operator beforehand which faces can be considered to coincide. Basically, the caller performs part of the boolean operation.

Sometimes the application knows that two faces match because of the way the bodies are constructed; i.e., the application knows which faces are intended to match.

Having a list of matching face pairs may allow the matched boolean operator to resolve other geometric operations that otherwise it would not be able to work out. In general, providing matched faces speeds up the boolean operation and makes results more reliable.

The arguments FaceList1 and FaceList2 arguments can be empty lists. If matching face pairs are passed in, these faces must match such that:
- the surface geometry is coinciding.
- for each edge in a face, there is an edge in the other face that coincides

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IBody2.MatchedBoolean3`

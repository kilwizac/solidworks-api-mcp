---
type: method
interface: IBody2
member: IDraftBody2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, geometry]
---

# IBody2.IDraftBody2

Adds drafts to the specified faces on a temporary body. This method modifies the body.

## Signature

```csharp
System.Boolean IDraftBody2(System.Int32 NumOfFaces, ref Face2 FaceList, ref Edge EdgeList, MathPoint BasePoint, System.Double DraftAngle, ref System.Double Dir)
```

## Parameters

- `NumOfFaces` (System.Int32): Number of faces to draft
- `FaceList` (Face2): Array of faces to draft
- `EdgeList` (Edge): Array of edges, one for each face, along which to apply the drafts
- `BasePoint` (MathPoint): Pointer to a MathPoint object (x,y,z values of the base point)
- `DraftAngle` (System.Double): Draft angle
- `Dir` (System.Double):

  Array of 3 doubles (x, y, z), a vector which specifies the direction
  of the draft

## Return Value

True if drafts are applied, false if not

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## See Also

- `IBody2.DraftBody2`

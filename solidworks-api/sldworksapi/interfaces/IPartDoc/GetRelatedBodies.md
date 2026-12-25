---
type: method
interface: IPartDoc
member: GetRelatedBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, parts, ui]
---

# IPartDoc.GetRelatedBodies

Creates a list of all the related bodies in a part.

## Signature

```csharp
System.Object GetRelatedBodies()
```

## Return Value

Array of related bodies

## Remarks

The list contains only those bodies associated with reference surfaces. What results is a list of bodies, which is related to the model, but it does not include the part body itself.

A reference surface feature can consist of one or more surfaces knitted together. Each reference surface feature has two IBody2 objects:
- One for the front faces
- One for the back faces

Each IBody2 object has one or more faces depending on whether the reference surface feature is a set of knitted surfaces or a single underlying surface. The corresponding faces for each body pair should have normal vectors that are opposite.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IPartDoc.EnumBodies3`
- `IPartDoc.EnumRelatedSectionedBodies2`
- `IPartDoc.EnumRelatedBodies2`
- `IPartDoc.GetRelatedSectionedBodies`

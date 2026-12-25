---
type: property
interface: IPartialEdgeFilletData
member: ReferenceOffsetEnd
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, geometry]
readonly: true
---

# IPartialEdgeFilletData.ReferenceOffsetEnd

Gets the offset reference for the end condition for this partial edge fillet.

## Signature

```csharp
System.Object ReferenceOffsetEnd {get;}
```

## Return Value

Offset reference (2D/3D sketch point, reference point, planar face)

## Remarks

This property is valid only if IPartialEdgeFilletData::EndCondition is swSimpleFilletPartialEdgeCondition_e.PartialEdgeReferenceOffset.

Use IPartialEdgeFilletData::ReferenceOffsetEndType to get the type of object returned by this property.

To modify the reference offset for the end condition of the fillet after creation, you must call IPartialEdgeFilletData::SetPartialFilletParameters.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

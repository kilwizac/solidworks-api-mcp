---
type: method
interface: IPartDoc
member: EnumBodies3
returns: EnumBodies2
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [core, parts, ui]
---

# IPartDoc.EnumBodies3

Enumerates the bodies in this part.

## Signature

```csharp
EnumBodies2 EnumBodies3(System.Int32 BodyType, System.Boolean BVisibleOnly)
```

## Parameters

- `BodyType` (System.Int32): Type of body as defined in swBodyType_e
- `BVisibleOnly` (System.Boolean): True gets only visible bodies, false gets all bodies

## Return Value

Enumerated list of bodies

## Remarks

To use the enumerated list, see IEnumBodies2 functions.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IPartDoc.EnumRelatedBodies2`
- `IPartDoc.EnumRelatedSectionedBodies2`
- `IPartDoc.GetRelatedBodies`
- `IPartDoc.GetRelatedSectionedBodies`
- `IBody2`

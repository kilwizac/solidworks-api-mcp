---
type: method
interface: IComponent2
member: EnumBodies3
returns: EnumBodies2
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [assemblies]
---

# IComponent2.EnumBodies3

Gets the bodies in the component in a multibody part.

## Signature

```csharp
EnumBodies2 EnumBodies3(System.Int32 BodyType, System.Boolean VisibleOnly)
```

## Parameters

- `BodyType` (System.Int32): Type of body as defined by swBodyType_e
- `VisibleOnly` (System.Boolean): True to get visible bodies only, false to get all bodies

## Return Value

Enumerated list of bodies

## Remarks

This method only supports solid and sheet (surface) types.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IComponent2.EnumRelatedBodies`
- `IComponent2.EnumSectionedBodies`
- `IComponent2.GetBodies3`
- `IComponent2.GetBody`
- `IComponent2.IGetBody`
- `IPartDoc.EnumBodies3`

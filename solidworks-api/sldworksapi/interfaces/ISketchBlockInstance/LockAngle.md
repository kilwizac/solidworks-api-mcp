---
type: property
interface: ISketchBlockInstance
member: LockAngle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISketchBlockInstance.LockAngle

Gets or sets whether the angle around the insertion point which to rotate this block instance is locked.

## Signature

```csharp
System.Boolean LockAngle {get; set;}
```

## Return Value

True to lock the angle of this block instance, false to not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockInstance.Angle`
- `ISketchBlockInstance.InstancePosition`
- `ISketchBlockDefinition.InsertionPoint`

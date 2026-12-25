---
type: method
interface: IMassProperty
member: SetCoordinateSystem
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP2
categories: [documents]
---

# IMassProperty.SetCoordinateSystem

Sets the coordinate system to use when calculating mass properties for this model.

## Signature

```csharp
System.Boolean SetCoordinateSystem(MathTransform Coords)
```

## Parameters

- `Coords` (MathTransform): Math transform

## Return Value

True if the coordinate system is set, false if not

## Availability

SOLIDWORKS 2003 SP2, Revision Number 11.2

## See Also

- `IModelDoc2.GetCurrentCoordinateSystemName`
- `IModelDoc2.InsertCoordinateSystem`
- `IModelDocExtension.GetCoordinateSystemTransformByName`

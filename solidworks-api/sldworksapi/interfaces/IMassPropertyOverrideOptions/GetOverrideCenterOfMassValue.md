---
type: method
interface: IMassPropertyOverrideOptions
member: GetOverrideCenterOfMassValue
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# IMassPropertyOverrideOptions.GetOverrideCenterOfMassValue

Gets the override center of mass.

## Signature

```csharp
System.Object GetOverrideCenterOfMassValue(out System.String CoordinateSystemName)
```

## Parameters

- `CoordinateSystemName` (System.String): Name of the coordinate system in which the center of mass is defined

## Return Value

Array of three doubles of the x, y, and z coordinates of the center of mass

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IMassPropertyOverrideOptions.SetOverrideCenterOfMassValue`
- `IMassProperty2.CenterOfMass`
- `IMassPropertyOverrideOptions.OverrideCenterOfMass`

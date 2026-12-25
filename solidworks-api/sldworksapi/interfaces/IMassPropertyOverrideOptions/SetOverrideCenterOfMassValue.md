---
type: method
interface: IMassPropertyOverrideOptions
member: SetOverrideCenterOfMassValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# IMassPropertyOverrideOptions.SetOverrideCenterOfMassValue

Overrides the calculated center of mass of the model currently being edited.

## Signature

```csharp
System.Boolean SetOverrideCenterOfMassValue(System.Object Value, System.String CoordinateSystemName)
```

## Parameters

- `Value` (System.Object): Array of three doubles of the x, y, and z coordinates of the center of mass
- `CoordinateSystemName` (System.String): Name of the coordinate system in which the center of mass is defined

## Return Value

True if the center of mass is successfully overridden, false if not

## Remarks

This method is valid only if IMassPropertyOverrideOptions::OverrideCenterOfMass is set to true.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IMassProperty2.CenterOfMass`

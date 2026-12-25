---
type: method
interface: IModelDocExtension
member: IGetMassProperties
returns: System.Double
docset: sldworksapi
deprecated: true
since_version: 2003 SP0
categories: [core, ui]
---

# IModelDocExtension.IGetMassProperties

Obsolete. Superseded by IModelDocExtension::GetMassProperties2.

## Signature

```csharp
System.Double IGetMassProperties(System.Int32 Accuracy, ref System.Int32 Status)
```

The help page gives `Status` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Accuracy` (System.Int32):

  - 0 = as is
  - 1 = default
  - 2 = maximum
- `Status` (System.Int32): Status of the mass property results as defined in swMassPropertiesStatus_e

## Return Value

- in-process, unmanaged C++: Pointer to an array of size 13; the last element is the accuracy at which returned mass properties are calculated (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The return value is a 0-based array of doubles as follows:

```
[ CenterOfMassX, CenterOfMassY, CenterOfMassZ, Volume, Area, Mass, MomXX, MomYY, MomZZ, MomXY, MomZX, MomYZ, Accuracy ]
```

You can use ISldWorks::GetUserPreferenceDoubleValue and swMaterialPropertyDensity to get the density of the SOLIDWORKS part. If the user did not explicitly set the density, then SOLIDWORKS uses a value of 1.0. You can also derive the density of the body by calculating:

```
Density = ( Mass / Volume )
```

This method returns metric units unless explicitly specified otherwise.

| If this object is... | Then... |
|---|---|
| An assembly | SOLIDWORKS does not include any suppressed components in the mass property analysis. See IComponent2::GetSuppression to determine the state of each assembly component. This method returns the moments of inertia (MOI) about the assembly center-of-gravity coordinate system aligned with the assembly axes. |
| A part | The calculated origin for the returned values are based on the default coordinate systems of the model document. They are not based on the selected coordinate system. |

This method supports multibody parts.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IModelDocExtension.CreateMassProperty`
- `IModelDocExtension.GetMassProperties`
- `IMassProperty`

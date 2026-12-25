---
type: method
interface: IMassPropertyOverrideOptions
member: SetOverridePrincipalMomentsOfInertia
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents]
---

# IMassPropertyOverrideOptions.SetOverridePrincipalMomentsOfInertia

Overrides the calculated principal moments of inertia of the model currently being edited.

## Signature

```csharp
System.Boolean SetOverridePrincipalMomentsOfInertia(System.Object Value)
```

## Parameters

- `Value` (System.Object): Array of three doubles of the principal moments of inertia: [ Px, Py, Pz ]

## Return Value

True if the prinicpal moments of inertia are successfully overridden, false if not

## Remarks

This method is valid only if IMassPropertyOverrideOptions::OverrideMomentsOfInertia is set to true.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IMassProperty2.PrincipalMomentsOfInertia`

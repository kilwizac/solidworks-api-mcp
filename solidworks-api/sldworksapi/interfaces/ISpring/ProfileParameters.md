---
type: property
interface: ISpring
member: ProfileParameters
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP1
categories: [documents]
readonly: false
---

# ISpring.ProfileParameters

Gets or sets the section profile parameters for the spring.

## Signature

```csharp
System.Object ProfileParameters {get; set;}
```

## Return Value

Array of three doubles (see Remarks)

## Remarks

The values of the array depend on the type of profile.

| Type of profile | Values |
|---|---|
| Circular | [ diameter, 0, 0 ] |
| Square | [ height, width ] |
| Trapezoid | [ height, bottom, top ] |

Use ISpring::ProfileType to set the spring's type of profile.

## Availability

SOLIDWORKS 2005 SP1, Revision Number 13.1

## See Also

- `ISpring.BaseProfile`
- `ISpring.GetProfilePoints`
- `ISpring.SectionProfile`
- `ISpring.SectionProfileCenter`

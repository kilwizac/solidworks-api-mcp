---
type: property
interface: ISpring
member: ProfileType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP1
categories: [documents]
readonly: false
---

# ISpring.ProfileType

Gets or sets the section profile type of the spring.

## Signature

```csharp
System.Int32 ProfileType {get; set;}
```

## Return Value

Section profile type as defined in swSpringProfileType_e

## Remarks

Use ISpring::ProfileParameters to set the spring's section profile parameters.

## Availability

SOLIDWORKS 2005 SP1, Revision Number 13.1

## See Also

- `ISpring.BaseProfile`
- `ISpring.GetProfilePoints`
- `ISpring.SectionProfile`
- `ISpring.SectionProfileCenter`

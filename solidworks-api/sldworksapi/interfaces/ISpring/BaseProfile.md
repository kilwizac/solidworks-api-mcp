---
type: property
interface: ISpring
member: BaseProfile
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2005 SP1
categories: [documents]
readonly: false
---

# ISpring.BaseProfile

Gets or sets the base profile of the spring.

## Signature

```csharp
Body2 BaseProfile {get; set;}
```

## Return Value

Body (see Remarks)

## Remarks

This body references an edge that sets the overall diameter of the spring. The profile of the coil (called a section profile) is swept around the radius of this circular edge.

## Availability

SOLIDWORKS 2005 SP1, Revision Number 13.1

## See Also

- `ISpring.GetProfilePoints`
- `ISpring.ProfileParameters`
- `ISpring.ProfileType`
- `ISpring.SectionProfile`
- `ISpring.SectionProfileCenter`

---
type: property
interface: ISpring
member: SectionProfile
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2005 SP1
categories: [documents]
readonly: false
---

# ISpring.SectionProfile

Gets or sets the section profile for the spring.

## Signature

```csharp
Body2 SectionProfile {get; set;}
```

## Return Value

Body (see Remarks)

## Remarks

The profile refers to the body associated with a circular edge that determines the base diameter of the spring. For example, to create a spring on a circular sketch, use ISketch::GetContourEdges or ISketch::IGetContours and IEdge::GetBody.

## Availability

SOLIDWORKS 2005 SP1, Revision Number 13.1

## See Also

- `ISpring.BaseProfile`
- `ISpring.GetProfilePoints`
- `ISpring.ProfileParameters`
- `ISpring.ProfileType`
- `ISpring.SectionProfileCenter`

---
type: property
interface: IPartingSurfaceFeatureData
member: PullDirectionType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: true
---

# IPartingSurfaceFeatureData.PullDirectionType

Gets the type of entity that specifies the direction of pull for this parting surface feature.

## Signature

```csharp
System.Int32 PullDirectionType {get;}
```

## Return Value

Type of entity that represents the direction of pull as defined by swSelectType_e:
- swSelEDGES
- swSelDATUMAXES
- swSelDATUMPLANES
- swSelFaCES

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IPartingSurfaceFeatureData.PullDirectionBase`

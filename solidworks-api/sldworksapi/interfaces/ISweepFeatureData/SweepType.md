---
type: property
interface: ISweepFeatureData
member: SweepType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: true
---

# ISweepFeatureData.SweepType

Gets the type of this sweep feature.

## Signature

```csharp
System.Int32 SweepType {get;}
```

## Return Value

Sweep type as defined in swFeatureNameID_e:
- swFmSweep (swept boss)
- swFmSweepCut (swept cut)
- swRefSurface (swept surface)

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

---
type: property
interface: IWrapSketchFeatureData
member: PullDirection
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, sketches]
readonly: false
---

# IWrapSketchFeatureData.PullDirection

Gets or sets the pull direction for this wrap feature.

## Signature

```csharp
System.Object PullDirection {get; set;}
```

## Return Value

Pointer one of the following entities as defined in swSelectType_e:
- swSelDATUMAXES
- swSelDATUMPLANES
- swSelEDGES
- swSelEXTSKETCHPOINTS
- swSelEXTSKETCHSEGS
- swSelFACES
- swSelLOCATIONS

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

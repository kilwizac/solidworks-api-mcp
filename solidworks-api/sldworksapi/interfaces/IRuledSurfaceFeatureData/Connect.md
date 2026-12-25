---
type: property
interface: IRuledSurfaceFeatureData
member: Connect
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IRuledSurfaceFeatureData.Connect

Gets or sets whether or not to connect the surfaces of this ruled-surface feature.

## Signature

```csharp
System.Boolean Connect {get; set;}
```

## Return Value

True to connect surfaces, false to remove connecting surfaces

## Remarks

Connecting surfaces are usually created between sharp corners.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

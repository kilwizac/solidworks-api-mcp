---
type: method
interface: IMirrorPartFeatureData
member: GetMirrorPlane
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, parts]
---

# IMirrorPartFeatureData.GetMirrorPlane

Gets the plane about which this part is mirrored.

## Signature

```csharp
System.Object GetMirrorPlane()
```

## Return Value

IRefPlane or IFace2

## Remarks

Before calling this method, call IMirrorPartFeatureData::GetMirrorPlaneType to determine the type of mirror plane that this method returns.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the IMirrorPartFeatureData examples.

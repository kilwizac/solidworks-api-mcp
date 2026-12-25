---
type: method
interface: IMirrorPartFeatureData
member: GetMirrorPlaneType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, parts]
---

# IMirrorPartFeatureData.GetMirrorPlaneType

Gets whether the mirror plane is a face or a reference plane.

## Signature

```csharp
System.Int32 GetMirrorPlaneType()
```

## Return Value

Type of mirror plane as defined in swMirrorPlaneType_e

## Remarks

Call this method to determine the type of mirror plane returned by IMirrorPartFeatureData::GetMirrorPlane.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the IMirrorPartFeatureData examples.

---
type: method
interface: IDimXpertCompoundNotchFeature
member: GetBottomFeature
returns: DimXpertFeature
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompoundNotchFeature.GetBottomFeature

Gets the bottom DimXpert feature for this DimXpert compound notch.

## Signature

```csharp
DimXpertFeature GetBottomFeature()
```

## Return Value

IDimXpertFeature

## Remarks

Only blind notches have bottom features. The bottom feature of a blind notch is a DimXpert plane feature in which the plane is perpendicular to the notch axis.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

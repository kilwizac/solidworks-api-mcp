---
type: method
interface: IDimXpertCompoundClosedSlot3DFeature
member: GetBottomFeature
returns: DimXpertFeature
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompoundClosedSlot3DFeature.GetBottomFeature

Gets the bottom DimXpert feature for this DimXpert compound closed slot.

## Signature

```csharp
DimXpertFeature GetBottomFeature()
```

## Return Value

IDimXpertFeature

## Remarks

Only blind slots have bottom features. The bottom feature of a blind slot is a DimXpert plane feature in which the plane is perpendicular to the slot axis.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

---
type: property
interface: IRefPlaneFeatureData
member: ReversedReferenceDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP4
categories: [features]
readonly: false
---

# IRefPlaneFeatureData.ReversedReferenceDirection

Gets or sets whether to reverse the direction of the specified reference for this reference plane feature.

## Signature

```csharp
System.Boolean ReversedReferenceDirection(System.Int32 ReferenceIndex) {get; set;}
```

## Parameters

- `ReferenceIndex` (System.Int32): Index of the reference whose direction to set as defined in swRefPlaneReferenceIndex_e

## Return Value

True to reverse the direction of the specified reference, false to not

## Remarks

IMPORTANT: Reference planes created in SOLIDWORKS 2010 or later are constraint based; reference planes created in SOLIDWORKS 2009 or earlier are not. See the Remarks section in the IRefPlaneFeatureData interface topic for details about reference planes and this interface.

## Availability

SOLIDWORKS 2018 SP04, Revision Number 26.4

## See Also

- `IRefPlaneFeatureData.Reference`

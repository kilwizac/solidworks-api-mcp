---
type: property
interface: IRefPlaneFeatureData
member: Constraint
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
readonly: false
---

# IRefPlaneFeatureData.Constraint

Gets or sets the constraint for the specified reference for this reference plane feature.

## Signature

```csharp
System.Int32 Constraint(System.Int32 Index) {get; set;}
```

## Parameters

- `Index` (System.Int32): Index of the specified reference as defined in swRefPlaneReferenceIndex_e

## Return Value

Constraint as defined in swRefPlaneReferenceConstraints_e

## Remarks

IMPORTANT: Reference planes created in SOLIDWORKS 2010 or later are constraint based; reference planes created in SOLIDWORKS 2009 or earlier are not. See the Remarks section in the IRefPlaneFeatureData interface topic for details about reference planes and this interface.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IRefPlaneFeatureData.Reference`

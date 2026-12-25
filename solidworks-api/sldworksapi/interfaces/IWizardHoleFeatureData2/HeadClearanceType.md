---
type: property
interface: IWizardHoleFeatureData2
member: HeadClearanceType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.HeadClearanceType

Gets the type of head clearance for this countersink Hole Wizard feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 HeadClearanceType {get; set;}
```

## Return Value

Type of head clearance as defined in swWzdHoleCounterSinkHeadClearanceTypes_e

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

See Create Holes Using Hole Wizard and Sketch Points examples in IWizardHoleFeatureData2.

## See Also

- `IWizardHoleFeatureData2.HeadClearance`

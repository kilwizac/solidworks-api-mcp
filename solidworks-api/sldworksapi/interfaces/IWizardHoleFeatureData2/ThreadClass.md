---
type: property
interface: IWizardHoleFeatureData2
member: ThreadClass
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.ThreadClass

Gets or sets the thread class for this Hole Wizard feature..

## Signature

```csharp
System.String ThreadClass {get; set;}
```

## Return Value

One of the following thread classes:
- 1B
- 2B
- 3B

## Remarks

This property is relevant only for the ANSI inch standard.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWizardHoleFeatureData2.ThreadAngle`
- `IWizardHoleFeatureData2.ThreadDepth`
- `IWizardHoleFeatureData2.ThreadDiameter`
- `IWizardHoleFeatureData2.ThreadEndCondition`

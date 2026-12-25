---
type: property
interface: IRibFeatureData2
member: EnableDraft
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IRibFeatureData2.EnableDraft

Gets or sets whether the rib has an associated draft.

## Signature

```csharp
System.Boolean EnableDraft {get; set;}
```

## Return Value

True if the rib has a draft, false if not

## Remarks

Changing the value of this property does not affect geometry until IFeature::ModifyDefinition or IFeature::IModifyDefinition2 is called.

Use IRibFeatureData2::DraftOutward and IRibFeatureData2::DraftAngle for additional draft control.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IRibFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRibFeatureData2.html)

## See Also

- `IRibFeatureData2.RefSketchIndex`

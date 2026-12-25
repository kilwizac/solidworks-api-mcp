---
type: property
interface: IDerivedPartFeatureData
member: ImportHoleWizardData
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, file-io, parts]
readonly: false
---

# IDerivedPartFeatureData.ImportHoleWizardData

Gets or sets whether to import Hole Wizard data with the derived part feature.

## Signature

```csharp
System.Boolean ImportHoleWizardData {get; set;}
```

## Return Value

True to import its Hole Wizard data, false to not

## Remarks

This property is valid only if IDerivedPartFeatureData::ImportSolidBodies is true.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

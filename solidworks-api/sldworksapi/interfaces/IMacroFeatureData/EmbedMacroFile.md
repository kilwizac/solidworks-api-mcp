---
type: method
interface: IMacroFeatureData
member: EmbedMacroFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, file-io]
---

# IMacroFeatureData.EmbedMacroFile

Sets whether to embed the macro file in the model with the macro feature.

## Signature

```csharp
System.Boolean EmbedMacroFile()
```

## Return Value

True to embed the macro file in the model with the macro feature, false to not

## Remarks

Call IMacroFeatureData::MacroFileEmbedded to determine if the macro file is embedded with the macro feature.

If this property is set to false, you should specify a detailed error message to display in the What's Wrong dialog when SOLIDWORKS fails to find files during macro feature load or rebuild. Specify this error message using IMacroFeatureData:Provider.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

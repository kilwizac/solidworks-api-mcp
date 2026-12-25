---
type: property
interface: IConfigurationManager
member: ShowPreview
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [documents]
readonly: false
---

# IConfigurationManager.ShowPreview

Gets or sets whether to display the preview of a selected configuration.

## Signature

```csharp
System.Boolean ShowPreview {get; set;}
```

## Return Value

True to display the preview, false to restore the original ConfigurationManager

## Remarks

Before using this property, you must activate and select the configuration to preview. If multiple configurations are selected, the last one's preview is displayed. The preview displays in the configuration pane below or above the pane of the selected configuration.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Work With Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Work_with_Configurations_Example_VB.htm)

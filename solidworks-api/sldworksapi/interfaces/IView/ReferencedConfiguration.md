---
type: property
interface: IView
member: ReferencedConfiguration
returns: System.String
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
readonly: false
---

# IView.ReferencedConfiguration

Gets or sets the configuration referenced by this drawing view.

## Signature

```csharp
System.String ReferencedConfiguration {get; set;}
```

## Return Value

Name of the configuration for the drawing view

## Remarks

After changing the configuration, you must call IModelDoc2::EditRebuild3 to see the changes.

## Examples

- [Get Configurations Referenced in View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Configurations_Referenced_in_View_Example_CSharp.htm)
- [Get Configurations Referenced in View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Configurations_Referenced_in_View_Example_VBNET.htm)
- [Get Configurations Referenced in View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Configurations_Referenced_in_View_Example_VB.htm)

## See Also

- `IView.GetReferencedModelName`
- `IView.ReferencedDocument`
- `IView.ReferencedConfigurationID`

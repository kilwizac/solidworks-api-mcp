---
type: property
interface: IView
member: LinkParentConfiguration
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [drawings, ui]
readonly: false
---

# IView.LinkParentConfiguration

Gets or sets whether to link a projected or auxiliary view with the parent configuration.

## Signature

```csharp
System.Boolean LinkParentConfiguration {get; set;}
```

## Return Value

True to link a projected or auxiliary view with the parent configuration, false to not

## Remarks

After setting this property, call IModelDoc2::EditRebuild3.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Link Projected View to Parent Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Link_Projected_View_to_Parent_Configuration_Example_CSharp.htm)
- [Link Projected View to Parent Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Link_Projected_View_to_Parent_Configuration_Example_VBNET.htm)
- [Link Projected View to Parent Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Link_Projected_View_to_Parent_Configuration_Example_VB.htm)

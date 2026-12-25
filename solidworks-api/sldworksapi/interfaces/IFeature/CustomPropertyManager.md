---
type: property
interface: IFeature
member: CustomPropertyManager
returns: CustomPropertyManager
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
readonly: true
---

# IFeature.CustomPropertyManager

Gets the custom property information for weldment and cut-list item features only.

## Signature

```csharp
CustomPropertyManager CustomPropertyManager {get;}
```

## Return Value

Pointer to the ICustomPropertyManager object

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Add and Get Custom Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Get_Custom_Properties_Example_VB.htm)
- [Get Custom Properties for Cut-list Item (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Cut-list_Item_Example_VB.htm)

## See Also

- `IModelDocExtension.CustomPropertyManager`
- `IConfiguration.CustomPropertyManager`

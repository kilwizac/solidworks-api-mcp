---
type: property
interface: ICustomPropertyManager
member: Count
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents]
readonly: true
---

# ICustomPropertyManager.Count

Gets the number of custom properties.

## Signature

```csharp
System.Int32 Count {get;}
```

## Return Value

0 or the number of custom properties

## Remarks

Call this method before calling ICustomPropertyManager::IGetNames.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Custom Properties for Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VB.htm)
- [Get Custom Properties for Cut-list Item (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Cut-list_Item_Example_VB.htm)

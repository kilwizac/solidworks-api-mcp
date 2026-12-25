---
type: method
interface: IConfiguration
member: Select2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, selections]
---

# IConfiguration.Select2

Selects the configuration.

## Signature

```csharp
System.Boolean Select2(System.Boolean AppendFlag, SelectData SelectData)
```

## Parameters

- `AppendFlag` (System.Boolean):

  True appends the configuration to the selection list, false replaces the selection
  list with the configuration
- `SelectData` (SelectData): Pointer to the ISelectData object

## Return Value

True if the configuration is selected, false if not

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Add Derived Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Derived_Configurations_Example_VB.htm)
- [Add Derived Configurations (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Derived_Configurations_Example_VBNET.htm)
- [Add Derived Configurations (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Derived_Configurations_Example_CSharp.htm)

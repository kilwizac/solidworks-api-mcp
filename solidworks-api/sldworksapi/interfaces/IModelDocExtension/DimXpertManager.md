---
type: property
interface: IModelDocExtension
member: DimXpertManager
returns: DimXpertManager
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, ui]
readonly: true
---

# IModelDocExtension.DimXpertManager

Gets the DimXpert schema for this configuration.

## Signature

```csharp
DimXpertManager DimXpertManager(System.String Configuration, System.Boolean CreateSchema) {get;}
```

## Parameters

- `Configuration` (System.String): Name of the configuration for which to retrieve the DimXpert schema
- `CreateSchema` (System.Boolean): True to create DimXpert schema if it does not already exist; false otherwise

## Return Value

IDimXpertManager object

## Remarks

This interface retrieves the DimXpert schema information for opened parts which can be accessed in SOLIDWORKS via either the DimXpertManager tab of the Management Panel or the DimXpert tab of the CommandManager.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpertManager Info (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpertManager_Info_Example_VB.htm)
- [Get DimXpertManager Info (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpertManager_Info_Example_VBNET.htm)

---
type: method
interface: IPartDoc
member: InsertPart3
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [core, parts, ui]
---

# IPartDoc.InsertPart3

Inserts the specified part in the specified configuration into this part.

## Signature

```csharp
Feature InsertPart3(System.String FileName, System.Int32 Options, System.String ConfigurationName)
```

## Parameters

- `FileName` (System.String): Name of the part file to insert
- `Options` (System.Int32): Insertion options as defined in swInsertPartOptions_e
- `ConfigurationName` (System.String): Name of FileName's configuration

## Return Value

Inserted feature

## Remarks

This method inserts the specified part at the origin of this part. To position the inserted part at a different location or orientation or both, use IFeatureManager::InsertMoveCopyBody2.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Modify Derived Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Derived_Part_Example_VB.htm)
- [Modify Derived Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Derived_Part_Example_VBNET.htm)
- [Modify Derived Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Derived_Part_Example_CSharp.htm)

## See Also

- `IDerivedPartFeatureData`

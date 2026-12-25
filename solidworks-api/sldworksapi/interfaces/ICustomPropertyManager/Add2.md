---
type: method
interface: ICustomPropertyManager
member: Add2
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2007 SP0
categories: [documents]
---

# ICustomPropertyManager.Add2

Obsolete. Superseded by ICustomPropertyManager::Add3.

## Signature

```csharp
System.Int32 Add2(System.String FieldName, System.Int32 FieldType, System.String FieldValue)
```

## Parameters

- `FieldName` (System.String): Name of custom property
- `FieldType` (System.Int32): Type of custom property as defined in swCustomInfoType_e
- `FieldValue` (System.String): Value of custom property

## Return Value

- 1 if custom property is added
- 0 if custom property is not added
- -1 if the custom property already exists

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ICustomPropertyManager.Delete`

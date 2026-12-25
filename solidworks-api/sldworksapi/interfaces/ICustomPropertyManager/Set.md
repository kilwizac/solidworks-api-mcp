---
type: method
interface: ICustomPropertyManager
member: Set
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [documents]
---

# ICustomPropertyManager.Set

Obsolete. Superseded by ICustomPropertyManager::Set2.

## Signature

```csharp
System.Int32 Set(System.String FieldName, System.String FieldValue)
```

## Parameters

- `FieldName` (System.String): Name of the existing custom property
- `FieldValue` (System.String): Value for the existing custom property

## Return Value

- 0 if the value for the existing custom property is set
- 1 if the value for the existing custom property is not set
- -1 if the custom property does not exist

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ICustomPropertyManager.Get2`

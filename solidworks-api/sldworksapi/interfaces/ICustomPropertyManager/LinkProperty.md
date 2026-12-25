---
type: method
interface: ICustomPropertyManager
member: LinkProperty
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [documents]
---

# ICustomPropertyManager.LinkProperty

Sets whether to link or unlink the specified custom property to or from its parent part.

## Signature

```csharp
System.Int32 LinkProperty(System.String FieldName, System.Boolean FieldLink)
```

## Parameters

- `FieldName` (System.String): Name of the custom property to link or unlink
- `FieldLink` (System.Boolean): True to link the custom property, false to unlink it

## Return Value

Result code as defined in swCustomLinkSetResult_e

## Remarks

This method is valid for cut-list, feature, model, and configuration custom properties.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `ICustomPropertyManager.LinkAll`

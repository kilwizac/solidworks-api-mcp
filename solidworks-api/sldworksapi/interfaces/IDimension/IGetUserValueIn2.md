---
type: method
interface: IDimension
member: IGetUserValueIn2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [dimensions, documents, ui]
---

# IDimension.IGetUserValueIn2

Gets the value of this dimension in the units of the specified document.

## Signature

```csharp
System.Double IGetUserValueIn2(ModelDoc2 Doc)
```

## Parameters

- `Doc` (ModelDoc2): Document whose units you want to use

## Return Value

Value of this dimension in the units of the document specified by Doc

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDimension.GetUserValueIn`
- `IDimension.GetSystemValue3`
- `IDimension.IGetSystemValue3`
- `IDimension.ISetSystemValue3`
- `IDimension.ISetUserValueIn3`
- `IDimension.SetSystemValue3`
- `IDimension.SetUserValueIn2`
- `IDimension.GetValue3`
- `IDimension.IGetValue3`

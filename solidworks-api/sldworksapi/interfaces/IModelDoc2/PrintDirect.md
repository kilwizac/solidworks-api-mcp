---
type: method
interface: IModelDoc2
member: PrintDirect
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.PrintDirect

Prints the current document to the default printer.

## Signature

```csharp
void PrintDirect()
```

## Remarks

| For this type of document... | Then this is printed... |
|---|---|
| Drawing | All sheets |
| Part or assembly | Active view |

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDocExtension.PrintOut`
- `IModelDocExtension.IPrintOut2`
- `IModelDoc2.PrintPreview`
- `IModelDoc2.Printer`
- `IModelDoc2.PageSetup`
- `IModelDoc2.IPageSetup`

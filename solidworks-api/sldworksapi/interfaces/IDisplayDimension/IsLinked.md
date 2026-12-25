---
type: property
interface: IDisplayDimension
member: IsLinked
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP2
categories: [dimensions]
readonly: true
---

# IDisplayDimension.IsLinked

Gets whether the dimension has text linked to it.

## Signature

```csharp
System.Boolean IsLinked {get;}
```

## Return Value

True if the text is linked to the dimension, false if not

## Availability

SOLIDWORKS 2003 SP2, Revision Number 11.2

## Examples

- [Unlink Dimensions (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Unlink_Dimensions_Example_VB.htm)

## See Also

- `IDisplayDimension.GetLinkedText`
- `IDisplayDimension.SetLinkedText`
- `IDisplayDimension.Unlink`

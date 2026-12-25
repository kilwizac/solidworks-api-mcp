---
type: method
interface: IBody2
member: IHide
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.IHide

Hides a temporary body using the specified part's context.

## Signature

```csharp
void IHide(PartDoc Part)
```

## Parameters

- `Part` (PartDoc): IPartDoc

## Remarks

While SOLIDWORKS is displaying your IBody2 object using IBody2::Display3, you cannot release it explicitly or implicitly. Before releasing or allowing your IBody2 object to be released, you must call this method to prevent it from being displayed.

COM applications should avoid explicitly releasing the IBody2 object by calling IBody2->Release() while it is being displayed by SOLIDWORKS.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBody2.Hide`

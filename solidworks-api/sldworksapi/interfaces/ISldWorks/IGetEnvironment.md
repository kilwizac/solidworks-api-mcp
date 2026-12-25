---
type: method
interface: ISldWorks
member: IGetEnvironment
returns: Environment
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks.IGetEnvironment

Gets the IEnvironment object.

## Signature

```csharp
Environment IGetEnvironment()
```

## Return Value

IEnvironment object

## Remarks

All numeric values returned from the IEnvironment object are relative to a unit text height of 1.0; i.e., if a symbol has a text height of 0.15, then you the numeric values returned by 0.15.

## See Also

- `ISldWorks.GetEnvironment`
